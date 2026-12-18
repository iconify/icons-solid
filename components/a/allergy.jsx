import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/upegn3n4t.css';
import '../../css/i/i2i2fbbcx.css';
import '../../css/w/wrck1ebui.css';
import '../../css/l/ljh3yv6yj.css';
import '../../css/u/ud5dqibpp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="upegn3n4t"/><circle class="i2i2fbbcx"/><circle class="wrck1ebui"/><circle class="ljh3yv6yj"/><circle class="ud5dqibpp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:allergy"} {...others} />);
}

export default Component;
