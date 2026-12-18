import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/ten9jlb4z.css';
import '../../css/v/vlbtgbbxk.css';
import '../../css/l/l7bia5acn.css';
import '../../css/z/zrnmzybnf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ten9jlb4z"/><path class="vlbtgbbxk"/><path class="l7bia5acn"/><path class="zrnmzybnf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:text-cursor"} {...others} />);
}

export default Component;
