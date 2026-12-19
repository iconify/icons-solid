import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/odlk6kbnf.css';
import '../../css/b/biqa33bhc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="odlk6kbnf"/><path class="biqa33bhc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:setting-broken"} {...others} />);
}

export default Component;
