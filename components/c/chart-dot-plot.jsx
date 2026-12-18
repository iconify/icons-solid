import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yoosi5bbj.css';
import '../../css/g/gx5t6abnn.css';
import '../../css/k/kv68icsqk.css';
import '../../css/f/f4wr7qmxt.css';
import '../../css/i/i_kvgv4vk.css';
import '../../css/s/scgymrfie.css';
import '../../css/p/ptomdeb6z.css';
import '../../css/e/e6xm18bsw.css';
import '../../css/a/anegior6k.css';
import '../../css/a/a6mpug0gw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="3.5" x2="20.5" y1="20.5" y2="20.5"/><circle class="yoosi5bbj"/><circle class="gx5t6abnn"/><circle class="kv68icsqk"/><circle class="f4wr7qmxt"/><circle class="i_kvgv4vk"/><circle class="scgymrfie"/><circle class="ptomdeb6z"/><circle class="e6xm18bsw"/><circle class="anegior6k"/><circle class="a6mpug0gw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:chart-dot-plot"} {...others} />);
}

export default Component;
