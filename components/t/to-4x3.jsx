import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n53hu8xtg.css';
import '../../css/n/nrkagxb7z.css';
import '../../css/b/bj3he-b2g.css';
import '../../css/k/kc48zwf1d.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="n53hu8xtg"/><path class="nrkagxb7z"/><path class="bj3he-b2g"/><path class="kc48zwf1d"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:to-4x3"} {...others} />);
}

export default Component;
