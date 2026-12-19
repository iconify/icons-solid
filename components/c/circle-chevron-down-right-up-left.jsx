import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/lmrg05rxt.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="lmrg05rxt"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:circle-chevron-down-right-up-left"} {...others} />);
}

export default Component;
