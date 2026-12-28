import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/e1nhvobmk.css';
import '../../css/g/g13m4rbgy.css';
import '../../css/s/s9kps_bxa.css';
import '../../css/v/v2v1kxyjg.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="e1nhvobmk"/><path class="g13m4rbgy"/><path class="s9kps_bxa"/><path class="v2v1kxyjg"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:tg-1x1"} {...others} />);
}

export default Component;
