import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/skt8xiv2c.css';
import '../../css/n/ntbi4_blj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="skt8xiv2c"/><path class="ntbi4_blj"/><line x1="10" x2="13.25" y1="10.5" y2="14.25"/><line x1="13.25" x2="10.25" y1="10.75" y2="14"/><line x1="7.75" x2="11.25" y1="17.5" y2="17.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:prescription"} {...others} />);
}

export default Component;
