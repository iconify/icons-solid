import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tvgt9zaqp.css';
import '../../css/o/o7ffhtwzt.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="cuyn6tgcc"><path transform="translate(-.664 -.664)scale(1.083)" class="tvgt9zaqp"/><path transform="translate(-.664 -.664)scale(1.083)" class="o7ffhtwzt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:cursor"} {...others} />);
}

export default Component;
