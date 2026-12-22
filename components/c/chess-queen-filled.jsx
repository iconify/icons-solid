import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/p0vlxdb4b.css';
import '../../css/c/co2zcgbzq.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="p0vlxdb4b"/><path clip-rule="evenodd" class="co2zcgbzq"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:chess-queen-filled"} {...others} />);
}

export default Component;
