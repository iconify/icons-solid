import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jt4omzmtj.css';
import '../../css/r/rbu2frbij.css';
import '../../css/c/c5k0q2skj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="jt4omzmtj"/><path class="rbu2frbij"/><path class="c5k0q2skj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:shopping-bag-plus"} {...others} />);
}

export default Component;
