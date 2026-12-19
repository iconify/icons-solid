import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/arnoq7xax.css';
import '../../css/s/s630mqsjs.css';
import '../../css/f/fzo3jiu9w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="arnoq7xax"/><path class="s630mqsjs"/><path class="fzo3jiu9w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:tag-user"} {...others} />);
}

export default Component;
