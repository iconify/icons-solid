import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n1lsf0bnc.css';
import '../../css/z/z_2ln0bid.css';
import '../../css/q/q-kaxebnh.css';
import '../../css/j/j91zegboj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="n1lsf0bnc"><path class="wm-k z_2ln0bid"/><path class="q-kaxebnh wm-k"/><path class="j91zegboj wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:person-cycling-gloss"} {...others} />);
}

export default Component;
