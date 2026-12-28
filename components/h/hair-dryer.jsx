import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/m-jnmfdka.css';
import '../../css/b/bnksj2emq.css';
import '../../css/b/b-hy9ga5o.css';
import '../../css/g/glyezgbdu.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="cuyn6tgcc"><path class="m-jnmfdka"/><path class="bnksj2emq"/><path class="b-hy9ga5o"/><path class="glyezgbdu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:hair-dryer"} {...others} />);
}

export default Component;
