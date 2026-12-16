import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/z5_f3p45d.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="z5_f3p45d"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"cbi:desk-lamp"} {...others} />);
}

export default Component;
