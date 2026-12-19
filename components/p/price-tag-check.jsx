import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/at67n8c8z.css';
import '../../css/m/mel9sac3j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="at67n8c8z"/><path class="mel9sac3j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"siunta:price-tag-check"} {...others} />);
}

export default Component;
