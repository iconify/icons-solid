import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/ouhfzdbqg.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ouhfzdbqg"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"cbi:snapmaker-u1-top-cover"} {...others} />);
}

export default Component;
