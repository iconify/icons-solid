import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/k2ct46i2n.css';
import '../../css/f/fnn_egnku.css';
import '../../css/l/lzn5ewc9i.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="k2ct46i2n"/><path class="fnn_egnku"/><path class="lzn5ewc9i"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:ai-01-solid"} {...others} />);
}

export default Component;
