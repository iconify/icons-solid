import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dwsr4uyex.css';
import '../../css/r/rwpzydb7d.css';
import '../../css/f/fj5exvu2i.css';
import '../../css/e/e7fechcjd.css';
import '../../css/a/a3rf_zesr.css';
import '../../css/m/mmb6hfb2v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dwsr4uyex"/><path class="rwpzydb7d"/><path class="fj5exvu2i"/><path class="e7fechcjd"/><path class="a3rf_zesr"/><path class="mmb6hfb2v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:eye-slash-twotone"} {...others} />);
}

export default Component;
