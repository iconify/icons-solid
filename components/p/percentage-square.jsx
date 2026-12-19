import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4giy5bta.css';
import '../../css/d/dxhf216bt.css';
import '../../css/t/t2mau4b5p.css';
import '../../css/b/btqmy897b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="m4giy5bta"/><path class="dxhf216bt"/><path class="t2mau4b5p"/><path class="btqmy897b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:percentage-square"} {...others} />);
}

export default Component;
