import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/u/uj1ee_zfv.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="uj1ee_zfv"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:square-arrow-out-down-left-s"} {...others} />);
}

export default Component;
