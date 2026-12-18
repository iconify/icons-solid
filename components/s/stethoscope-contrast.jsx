import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d83gk1bbf.css';
import '../../css/w/w5dhffrht.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="d83gk1bbf"/><path class="w5dhffrht"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:stethoscope-contrast"} {...others} />);
}

export default Component;
