import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/wz0ex3bhz.css';
import '../../css/c/c6enc_bst.css';
import '../../css/b/bdvho4_ne.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="wz0ex3bhz"/><path class="c6enc_bst"/><path class="bdvho4_ne"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:lychee-dark"} {...others} />);
}

export default Component;
