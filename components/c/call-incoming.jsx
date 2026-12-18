import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sexa75b4i.css';
import '../../css/i/i5m6onage.css';
import '../../css/n/n97d7xeyd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="sexa75b4i"/><path class="i5m6onage"/><path class="n97d7xeyd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:call-incoming"} {...others} />);
}

export default Component;
