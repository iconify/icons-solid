import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/b9jai66rx.css';
import '../../css/k/kl6y_kani.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="b9jai66rx"/><path class="kl6y_kani"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:arrow-up-duo-stroke"} {...others} />);
}

export default Component;
