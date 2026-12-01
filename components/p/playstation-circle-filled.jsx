import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/mboh_tbvs.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="mboh_tbvs"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"tabler:playstation-circle-filled"} {...others} />);
}

export default Component;
