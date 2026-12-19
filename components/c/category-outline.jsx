import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/dgnnq-9hf.css';
import '../../css/q/qyyhfnb7a.css';
import '../../css/e/e98zpwt4w.css';
import '../../css/r/rgj48jfdl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="dgnnq-9hf"/><path class="qyyhfnb7a"/><path class="e98zpwt4w"/><path class="rgj48jfdl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:category-outline"} {...others} />);
}

export default Component;
