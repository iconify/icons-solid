import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u47ypublx.css';
import '../../css/d/dglrjbgov.css';
import '../../css/q/qufcbofca.css';
import '../../css/n/nkezte_vn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="u47ypublx"/><circle class="dglrjbgov"/><path class="qufcbofca"/><line x1="15" x2="17.75" y1="4.25" y2="18.25"/><rect class="nkezte_vn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:vacuum-cleaner"} {...others} />);
}

export default Component;
