import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/l3mgerb_c.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="l3mgerb_c"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"cbi:elegoo-m1-ultra"} {...others} />);
}

export default Component;
