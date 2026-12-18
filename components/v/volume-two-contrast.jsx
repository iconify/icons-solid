import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/r9bnohb6r.css';
import '../../css/k/klufqubgv.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="r9bnohb6r"/><path class="klufqubgv"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:volume-two-contrast"} {...others} />);
}

export default Component;
