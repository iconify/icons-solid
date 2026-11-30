import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/c/cn2gbacjf.css';
import '../../css/q/quua2my5o.css';
import '../../css/t/t22ejlh4j.css';
import '../../css/p/pa4pe8b0a.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><clipPath id="SVGiexPuPse" clipPathUnits="userSpaceOnUse"><path class="cn2gbacjf"/></clipPath></defs><path transform="translate(-.664 -.664)scale(1.083)" class="quua2my5o"/><g clip-path="url(#SVGiexPuPse)" transform="translate(-.664 -.664)scale(1.083)"><path class="t22ejlh4j"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="pa4pe8b0a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:pencil"} {...others} />);
}

export default Component;
