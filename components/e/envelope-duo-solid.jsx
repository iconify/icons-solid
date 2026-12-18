import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/c5qoc23bg.css';
import '../../css/n/n_yckwbel.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="c5qoc23bg"/><path class="n_yckwbel"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:envelope-duo-solid"} {...others} />);
}

export default Component;
