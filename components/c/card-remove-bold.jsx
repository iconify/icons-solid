import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/pg5ud-bcf.css';
import '../../css/i/i5unv0b0q.css';
import '../../css/n/n6odbabbf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="pg5ud-bcf"/><path class="i5unv0b0q"/><path class="n6odbabbf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:card-remove-bold"} {...others} />);
}

export default Component;
