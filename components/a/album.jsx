import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/aird8bm4a.css';
import '../../css/u/ui578xbsq.css';
import '../../css/x/x4ochdi9u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="aird8bm4a"/><path class="ui578xbsq"/><path class="x4ochdi9u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:album"} {...others} />);
}

export default Component;
