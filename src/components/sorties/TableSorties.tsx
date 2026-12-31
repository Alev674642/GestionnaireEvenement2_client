import { useMemo } from "react";
import { CellProps, Column, useSortBy, useTable } from "react-table";
import BTable from "react-bootstrap/Table";
import { Tooltip, OverlayTrigger } from "react-bootstrap";
import { Link } from "react-router-dom";
import dateFormat from "dateformat";
import useWindowDimensions from "../utils/useWindowDimensions";
import Isortie from "../types/Isortie";
import { CATEGORIES } from "./categories";

const categorieToIcon = (categorie: string) => {
  const found = CATEGORIES[categorie];
  return (
    found && (
      <OverlayTrigger
        placement="right"
        delay={{ show: 250, hide: 400 }}
        overlay={<Tooltip id={`tooltip-right`}>{found.description}</Tooltip>}
      >
        <span>{found.emoji}</span>
      </OverlayTrigger>
    )
  );
};

const statusCell = (signalee: boolean) => (
  <OverlayTrigger
    placement="left"
    delay={{ show: 250, hide: 400 }}
    overlay={
      <Tooltip id={`tooltip-right`}>
        {signalee
          ? "Cet évènement à été signalé par un utilisateur. Il est actuellement verrouillé jusqu'à vérification par un administrateur."
          : "Cet évènement n'a pas été signalé. Si vous constatez un problème, merci de le signaler."}
      </Tooltip>
    }
  >
    <span>{signalee ? "❌" : "✔"}</span>
  </OverlayTrigger>
);

interface Iprops {
  data: Isortie[];
}

export default function TableSorties({ data }: Iprops) {
  const { width } = useWindowDimensions();

  const columns = useMemo(() => {
    const wide = width > 1000;
    const medium = width > 800;

    const categorie: Column<Isortie> = {
      Header: medium ? "Categorie" : "",
      accessor: "categorie",
      Cell: ({ value }: CellProps<Isortie, string>) => (
        <span>{categorieToIcon(value)}</span>
      ),
    };
    const name: Column<Isortie> = {
      Header: medium ? "Nom de la sortie" : "Titre",
      accessor: "name",
    };
    const ville: Column<Isortie> = { Header: "Ville", accessor: "lieu2" };
    const date: Column<Isortie> = {
      Header: "Date",
      accessor: "date",
      Cell: ({ value }: CellProps<Isortie, string>) => (
        <span>
          {dateFormat(value, medium ? "dd/mm/yyyy HH:MM" : "dd/mm/yy HH:MM")}
        </span>
      ),
    };
    const createur: Column<Isortie> = {
      Header: "Createur",
      accessor: "userPseudo",
    };
    const prix: Column<Isortie> = {
      Header: "Prix",
      accessor: "price",
      Cell: ({ value }: CellProps<Isortie, number>) =>
        value > 0 ? (
          <span>{value}€</span>
        ) : (
          <span
            style={{ color: "green", fontWeight: "bold" }}
            title="Sortie gratuite."
          >
            Gratuit
          </span>
        ),
    };
    const action: Column<Isortie> = {
      Header: "Action",
      accessor: "_id",
      Cell: ({ value }: CellProps<Isortie, string>) => (
        <Link
          className="btn btn-outline-primary btn-sm mx-0 mx-md-1"
          to={`/sortie/${value}`}
        >
          Détails
        </Link>
      ),
    };
    const statut: Column<Isortie> = {
      Header: "Statut",
      accessor: "signalee",
      Cell: ({ value }: CellProps<Isortie, boolean>) => statusCell(value),
    };

    if (wide) {
      return [categorie, name, ville, date, createur, prix, action, statut];
    }
    if (medium) return [categorie, name, ville, date, createur, action];
    return [categorie, name, ville, date, action];
  }, [width]);

  const { getTableProps, headerGroups, rows, prepareRow } = useTable(
    {
      columns,
      data,
    },
    useSortBy
  );

  // Render the UI for your table
  return (
    <BTable
      striped
      bordered
      hover
      responsive
      {...getTableProps()}
      className="tableEvenements"
    >
      <thead>
        {headerGroups.map((headerGroup) => (
          <tr {...headerGroup.getHeaderGroupProps()}>
            {headerGroup.headers.map((column) => (
              <th {...column.getHeaderProps(column.getSortByToggleProps())}>
                {column.render("Header")}
                {/* Add a sort direction indicator */}
                <span>
                  {column.isSorted ? (column.isSortedDesc ? " 🔽" : " 🔼") : ""}
                </span>
              </th>
            ))}
          </tr>
        ))}
      </thead>
      <tbody>
        {rows.map((row) => {
          prepareRow(row);
          return (
            <tr {...row.getRowProps()}>
              {row.cells.map((cell) => {
                return (
                  <td className="align-middle" {...cell.getCellProps()}>
                    {cell.render("Cell")}
                  </td>
                );
              })}
            </tr>
          );
        })}
      </tbody>
    </BTable>
  );
}
