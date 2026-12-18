import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/eyj8lb_tu.css';
import '../../css/t/tthpocfrn.css';
import '../../css/g/g2u6jhb3s.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="eyj8lb_tu"/><path class="tthpocfrn"/><path class="g2u6jhb3s"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:linkedin-contrast"} {...others} />);
}

export default Component;
