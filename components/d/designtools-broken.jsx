import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/t/ttnwkdbfx.css';
import '../../css/f/f-4pnsbju.css';
import '../../css/b/bfn5fqu-t.css';
import '../../css/c/ccffw4bkd.css';
import '../../css/z/z2zd1i5xv.css';
import '../../css/h/hy0l1hbae.css';
import '../../css/k/k78163bjy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="ttnwkdbfx"/><path class="f-4pnsbju"/><path class="bfn5fqu-t"/><path class="ccffw4bkd"/><path class="z2zd1i5xv"/><path class="hy0l1hbae"/><path class="k78163bjy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:designtools-broken"} {...others} />);
}

export default Component;
