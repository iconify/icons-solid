import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/r/runw2hbws.css';
import '../../css/u/ui3y6bc8r.css';
import '../../css/r/rqp9ptbmc.css';
import '../../css/t/tvo4jqbvm.css';
import '../../css/a/a28qy_b-w.css';
import '../../css/t/to9rd8bqg.css';
import '../../css/l/l3g10cbat.css';
import '../../css/s/s3995292q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGKaAdgbsX" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="runw2hbws"/></mask><g mask="url(#SVGKaAdgbsX)"><path class="ui3y6bc8r"/><path class="rqp9ptbmc"/><path class="tvo4jqbvm"/><path class="a28qy_b-w"/><path class="to9rd8bqg"/></g><path class="l3g10cbat"/><path class="s3995292q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:clipboard-clock-filled"} {...others} />);
}

export default Component;
