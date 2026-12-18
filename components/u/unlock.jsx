import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vy3atib9l.css';
import '../../css/f/fevr51bap.css';
import '../../css/e/eqp7fzbhw.css';
import '../../css/u/uw6indbog.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vy3atib9l"/><path class="fevr51bap"/><path class="eqp7fzbhw"/><path class="uw6indbog"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:unlock"} {...others} />);
}

export default Component;
