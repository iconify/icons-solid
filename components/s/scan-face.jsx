import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/b/b97q3omiz.css';
import '../../css/c/c067nqbzb.css';
import '../../css/b/b4e9mtufk.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><path transform="translate(-.664 -.664)scale(1.083)" class="b97q3omiz"/><path transform="translate(-.664 -.664)scale(1.083)" class="c067nqbzb"/><path transform="translate(-.664 -.664)scale(1.083)" class="b4e9mtufk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:scan-face"} {...others} />);
}

export default Component;
