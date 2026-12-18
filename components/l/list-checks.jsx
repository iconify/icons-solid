import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/s5x2dkbdd.css';
import '../../css/o/ouuy97bgg.css';
import '../../css/l/lejta_bla.css';
import '../../css/x/xe-rle-_o.css';
import '../../css/u/us9mnwirh.css';
import '../../css/c/cl80qpb5j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="s5x2dkbdd"/><path class="ouuy97bgg"/><path class="lejta_bla"/><path class="xe-rle-_o"/><path class="us9mnwirh"/><path class="cl80qpb5j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:list-checks"} {...others} />);
}

export default Component;
