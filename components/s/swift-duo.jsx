import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/ev5oft_ks.css';
import '../../css/f/f0k069-_f.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ev5oft_ks secondary"/><path class="f0k069-_f primary"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:swift-duo"} {...others} />);
}

export default Component;
