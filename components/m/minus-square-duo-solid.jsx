import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/lr7zz2fgi.css';
import '../../css/o/om_lfo6lx.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="lr7zz2fgi"/><path class="om_lfo6lx"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:minus-square-duo-solid"} {...others} />);
}

export default Component;
