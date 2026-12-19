import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gg6hyubxb.css';
import '../../css/n/nt_1ydb0w.css';
import '../../css/q/qy3v0h10p.css';
import '../../css/q/q6i15ebns.css';
import '../../css/i/igfw5ukhg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="gg6hyubxb"/><path class="nt_1ydb0w"/><path class="qy3v0h10p"/><path class="q6i15ebns"/><path class="igfw5ukhg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:card-tick-twotone"} {...others} />);
}

export default Component;
