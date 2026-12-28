import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/lppcq15os.css';
import '../../css/x/x1uj7nbcg.css';
import '../../css/q/q3dy1vivt.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="lppcq15os"/><path class="x1uj7nbcg"/><path class="q3dy1vivt"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:cr-4x3"} {...others} />);
}

export default Component;
