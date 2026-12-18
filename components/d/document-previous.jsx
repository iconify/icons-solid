import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/ogvlbkbxu.css';
import '../../css/z/z-jkz1bgd.css';
import '../../css/s/skm50jbxj.css';
import '../../css/c/ckmyi-b5d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ogvlbkbxu"/><path class="z-jkz1bgd"/><path class="skm50jbxj"/><path class="ckmyi-b5d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:document-previous"} {...others} />);
}

export default Component;
