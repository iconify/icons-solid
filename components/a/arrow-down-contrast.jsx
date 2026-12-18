import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/k0fp9qs8z.css';
import '../../css/z/zcneurbrj.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="k0fp9qs8z"/><path class="zcneurbrj"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:arrow-down-contrast"} {...others} />);
}

export default Component;
