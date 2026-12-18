import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/ywfc_z2mj.css';
import '../../css/n/nrza8efxi.css';
import '../../css/v/vz9jefb5d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="ywfc_z2mj"/><circle class="nrza8efxi"/><line x1="8.2" x2="15.8" y1="10.8" y2="6.7"/><path class="vz9jefb5d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:share-settings"} {...others} />);
}

export default Component;
