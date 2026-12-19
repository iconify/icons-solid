import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/icz10ikhc.css';
import '../../css/g/gusl42k-i.css';
import '../../css/f/fxan3yb2k.css';
import '../../css/b/beene2b4z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="icz10ikhc"/><path class="gusl42k-i"/><path class="fxan3yb2k"/><path class="beene2b4z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:gallery-favorite-bulk"} {...others} />);
}

export default Component;
