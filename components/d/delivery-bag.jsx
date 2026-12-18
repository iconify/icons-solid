import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/d207so45a.css';
import '../../css/o/oott5ibwn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="d207so45a"/><line x1="4" x2="20" y1="12.5" y2="12.5"/><line x1="10" x2="14" y1="16.75" y2="16.75"/><path class="oott5ibwn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:delivery-bag"} {...others} />);
}

export default Component;
