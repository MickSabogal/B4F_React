export default function CheckList(props) {
  return (
    <div>
        {props.items.map((item) => (
      <li key ={item.id}>
        <label className={props.item.done && "line-through"}>
          {props.text}
        </label>
      </li>
        ))};
    </div>
  );
}
