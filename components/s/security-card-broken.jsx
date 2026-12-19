import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sofkeibcr.css';
import '../../css/x/x5pkyrb8x.css';
import '../../css/f/fj2k8cc3y.css';
import '../../css/j/jzkbnaceu.css';
import '../../css/b/bac-qnlcf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="sofkeibcr"/><path class="x5pkyrb8x"/><path class="fj2k8cc3y"/><path class="jzkbnaceu"/><path class="bac-qnlcf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:security-card-broken"} {...others} />);
}

export default Component;
