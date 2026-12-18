import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bvpiawbws.css';
import '../../css/s/scyboq55f.css';
import '../../css/y/y18rdwb6w.css';
import '../../css/x/xzcas6bio.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bvpiawbws"/><circle class="scyboq55f"/><circle class="y18rdwb6w"/><circle class="xzcas6bio"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cloud-moon-snow"} {...others} />);
}

export default Component;
