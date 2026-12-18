import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/qw6giccfp.css';
import '../../css/r/rql58zb7o.css';
import '../../css/j/ja-10tt8j.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="qw6giccfp"/><path class="rql58zb7o"/><path class="ja-10tt8j"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:map-solid"} {...others} />);
}

export default Component;
