import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/u/uh0z94aiq.css';
import '../../css/r/rwltbuopr.css';
import '../../css/j/jk8juwbzq.css';
import '../../css/k/kcdsq1bdb.css';
import '../../css/a/avbxodb4z.css';
import '../../css/c/cka8m8b8g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="uh0z94aiq wm-shadow"/><path class="rwltbuopr wm-shadow"/><path class="jk8juwbzq"/><path class="kcdsq1bdb"/><path class="avbxodb4z"/><path class="cka8m8b8g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:crayon"} {...others} />);
}

export default Component;
