import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/l4pl-5bme.css';
import '../../css/a/a5ka7xbbt.css';
import '../../css/v/vzyywyb7q.css';
import '../../css/o/ozg21jbka.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="l4pl-5bme"/><line x1="9" x2="14" y1="16.5" y2="16.5"/><circle class="a5ka7xbbt"/><circle class="vzyywyb7q"/><line x1="7.25" x2="11.25" y1="7.75" y2="7.75"/><path class="ozg21jbka"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:garbage-truck"} {...others} />);
}

export default Component;
