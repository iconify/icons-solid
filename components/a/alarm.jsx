import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/p1nlvqv8p.css';
import '../../css/l/lf0yw9hws.css';
import '../../css/a/a6u4hxbdb.css';
import '../../css/o/otyutkwtu.css';
import '../../css/l/lq7a-_8su.css';
import '../../css/w/w6drkeu8u.css';
import '../../css/s/sw6mjab5l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="p1nlvqv8p"/><path class="lf0yw9hws"/><path class="a6u4hxbdb"/><path class="otyutkwtu"/><path class="lq7a-_8su"/><path class="w6drkeu8u"/><path class="sw6mjab5l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:alarm"} {...others} />);
}

export default Component;
