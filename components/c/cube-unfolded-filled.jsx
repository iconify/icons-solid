import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tfh0_p93k.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="tfh0_p93k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"tabler:cube-unfolded-filled"} {...others} />);
}

export default Component;
