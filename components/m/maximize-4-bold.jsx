import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nfxo9q3qm.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="nfxo9q3qm"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:maximize-4-bold"} {...others} />);
}

export default Component;
