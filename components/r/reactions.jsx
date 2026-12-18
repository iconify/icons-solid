import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xdn163b6f.css';
import '../../css/v/vdcx50lsv.css';
import '../../css/f/fzat2fbrb.css';
import '../../css/m/mry8a9dwc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xdn163b6f"/><circle class="vdcx50lsv"/><circle class="fzat2fbrb"/><path class="mry8a9dwc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:reactions"} {...others} />);
}

export default Component;
